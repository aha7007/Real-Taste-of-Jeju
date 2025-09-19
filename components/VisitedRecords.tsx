import React from 'react';
import { VisitedRecord } from '../types';
import { StarIcon } from './icons/StarIcon';

interface VisitedRecordsProps {
  records: VisitedRecord[];
  updateRecordNotes: (restaurantId: string, notes: string) => void;
  removeRecord: (restaurantId: string) => void;
  updateRecordRating: (restaurantId: string, rating: number) => void;
}

export const VisitedRecords: React.FC<VisitedRecordsProps> = ({ records, updateRecordNotes, removeRecord, updateRecordRating }) => {
  return (
    <div>
      <div className="bg-orange-500 text-white p-4 text-center shadow-md">
        <h2 className="text-2xl font-bold">방문 기록</h2>
      </div>
      <div className="p-4">
        {records.length === 0 ? (
          <div className="text-center text-slate-500 p-8 bg-white rounded-lg shadow-sm">
            <p>아직 방문 기록이 없습니다.</p>
            <p className="text-sm mt-2">식당 카드에서 '방문 기록 추가' 버튼을 눌러보세요!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {records.slice().reverse().map(record => (
              <div key={record.restaurantId} className="bg-white rounded-lg shadow-md p-4 border border-orange-100">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-4 flex-wrap">
                      <h3 className="text-lg font-bold text-slate-800">{record.name}</h3>
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <StarIcon
                            key={star}
                            filled={star <= (record.rating || 0)}
                            onClick={() => updateRecordRating(record.restaurantId, star)}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{new Date(record.visitDate).toLocaleDateString()}</p>
                  </div>
                  <button
                    onClick={() => removeRecord(record.restaurantId)}
                    className="text-red-500 hover:text-red-700 font-semibold text-sm flex-shrink-0 ml-2"
                  >
                    삭제
                  </button>
                </div>
                <div className="mt-2 text-sm text-slate-600 flex flex-wrap gap-2">
                  {record.mainDishes.map(dish => (
                    <span key={dish} className="bg-orange-100 text-orange-800 text-xs font-medium px-2 py-0.5 rounded-full">
                      {dish}
                    </span>
                  ))}
                </div>
                <div className="mt-3">
                  <textarea
                    className="w-full p-2 border border-orange-200 rounded-md text-sm focus:ring-1 focus:ring-orange-400 focus:border-orange-400 outline-none"
                    placeholder="간단한 메모 추가..."
                    rows={2}
                    value={record.notes || ''}
                    onChange={(e) => updateRecordNotes(record.restaurantId, e.target.value)}
                  ></textarea>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};